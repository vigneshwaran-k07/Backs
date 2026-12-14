import React, { useCallback, useRef, useState } from 'react';
import { CheckCircle2, ImagePlus, Loader2, RefreshCw, Trash2, UploadCloud } from 'lucide-react';
import { Control, FieldValues, Path, UseControllerProps, useController } from 'react-hook-form';
import { FieldShell } from './FieldShell';

interface FileUploadFieldProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  required?: boolean;
  /** Accepted MIME types. */
  accept?: string[];
  /** Max size of the selected file in MB (default 3). */
  maxSizeMB?: number;
  /** Longest edge in px; larger images are downscaled before saving (default 1200). */
  maxDimension?: number;
  hint?: string;
  className?: string;
}

const DEFAULT_ACCEPT = ['image/jpeg', 'image/png', 'image/webp'];

const readAsDataURL = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result as string);
    r.onerror = () => reject(new Error('Could not read the file'));
    r.readAsDataURL(file);
  });

/** Downscale big images so the stored value stays light. */
const resizeDataURL = (src: string, maxDim: number) =>
  new Promise<string>((resolve) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      if (scale === 1) return resolve(src);
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d')?.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/webp', 0.9));
    };
    img.onerror = () => resolve(src);
    img.src = src;
  });

const formatSize = (b: number) => (b > 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1)} MB` : `${Math.round(b / 1024)} KB`);

/**
 * Drag & drop / click image uploader. Form value is a string (data URL, or an existing image URL
 * when editing) so it plugs into the same `Product.image` field a backend upload would return.
 */
export function FileUploadField<T extends FieldValues>({
  name, control, label, required, accept = DEFAULT_ACCEPT, maxSizeMB = 3, maxDimension = 1200, hint, className,
}: FileUploadFieldProps<T>) {
  const rules: UseControllerProps<T>['rules'] = {
    validate: (v: unknown) => (required && !v ? `${label} is required` : true),
  };
  const { field, fieldState } = useController<T>({ name, control, rules });
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [fileError, setFileError] = useState<string>();
  const [meta, setMeta] = useState<{ name: string; size: number }>();

  const id = `field-${String(name)}`;
  const value = (field.value ?? '') as string;
  const error = fileError ?? fieldState.error?.message;
  const acceptLabel = accept.map((a) => a.split('/')[1].toUpperCase()).join(', ');

  const handleFile = useCallback(async (file?: File) => {
    if (!file) return;
    setFileError(undefined);
    if (!accept.includes(file.type)) return setFileError(`Only ${acceptLabel} images are allowed`);
    if (file.size > maxSizeMB * 1024 * 1024) return setFileError(`File is ${formatSize(file.size)} — max allowed is ${maxSizeMB} MB`);

    setLoading(true); setProgress(0);
    const tick = setInterval(() => setProgress((p) => Math.min(p + 20, 90)), 80); // visual feedback only
    try {
      const url = await resizeDataURL(await readAsDataURL(file), maxDimension);
      field.onChange(url);
      setMeta({ name: file.name, size: file.size });
      setProgress(100);
    } catch (e) {
      setFileError((e as Error).message);
    } finally {
      clearInterval(tick);
      setTimeout(() => setLoading(false), 250);
    }
  }, [accept, acceptLabel, field, maxDimension, maxSizeMB]);

  const remove = () => { field.onChange(''); setMeta(undefined); setFileError(undefined); if (inputRef.current) inputRef.current.value = ''; };
  const open = () => inputRef.current?.click();

  return (
    <FieldShell id={id} label={label} required={required} error={error}
      hint={hint ?? `${acceptLabel} · max ${maxSizeMB} MB · drag & drop or click`} className={className}>
      <input ref={inputRef} id={id} type="file" accept={accept.join(',')} className="sr-only"
        onChange={(e) => handleFile(e.target.files?.[0])} onBlur={field.onBlur} />

      {value ? (
        <div className="group relative rounded-2xl overflow-hidden border border-[#A87952]/30 bg-[#F7EBD7]">
          <img src={value} alt="Uploaded preview" className="w-full h-56 object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-0 inset-x-0 p-3 flex items-center justify-between gap-2">
            <div className="min-w-0 text-white">
              <p className="flex items-center gap-1.5 text-xs font-bold truncate">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="truncate">{meta?.name ?? 'Current image'}</span>
              </p>
              {meta && <p className="text-[10px] opacity-80">{formatSize(meta.size)}</p>}
            </div>
            <div className="flex gap-1.5 shrink-0">
              <button type="button" onClick={open} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/90 hover:bg-white text-[#3B241C] text-xs font-bold">
                <RefreshCw className="w-3.5 h-3.5" /> Replace
              </button>
              <button type="button" onClick={remove} aria-label="Remove image" className="p-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          {loading && <div className="absolute inset-0 bg-[#3B241C]/60 flex items-center justify-center"><Loader2 className="w-7 h-7 text-[#C69A55] animate-spin" /></div>}
        </div>
      ) : (
        <button
          type="button"
          ref={field.ref}
          onClick={open}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files?.[0]); }}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`w-full rounded-2xl border-2 border-dashed px-4 py-10 flex flex-col items-center gap-2 text-center transition-all focus:outline-none focus:ring-2 focus:ring-[#C69A55]/40 ${
            error ? 'border-red-400 bg-red-50/50'
              : dragging ? 'border-[#C69A55] bg-[#C69A55]/15 scale-[1.01]'
              : 'border-[#A87952]/40 bg-[#FFF9F0] hover:border-[#C69A55] hover:bg-[#F7EBD7]/60'}`}
        >
          {loading ? (
            <>
              <Loader2 className="w-8 h-8 text-[#C69A55] animate-spin" />
              <div className="w-40 h-1.5 rounded-full bg-[#A87952]/20 overflow-hidden">
                <div className="h-full bg-[#C69A55] transition-all" style={{ width: `${progress}%` }} />
              </div>
              <span className="text-xs font-semibold text-[#70452F]">Processing… {progress}%</span>
            </>
          ) : (
            <>
              <span className={`w-14 h-14 rounded-full flex items-center justify-center ${dragging ? 'bg-[#C69A55] text-[#3B241C]' : 'bg-[#3B241C] text-[#C69A55]'}`}>
                {dragging ? <ImagePlus className="w-6 h-6" /> : <UploadCloud className="w-6 h-6" />}
              </span>
              <span className="text-sm font-bold text-[#3B241C]">
                {dragging ? 'Drop to upload' : <>Drag & drop an image, or <span className="text-[#C69A55] underline">browse</span></>}
              </span>
              <span className="text-[11px] text-[#A87952]">{acceptLabel} up to {maxSizeMB} MB</span>
            </>
          )}
        </button>
      )}
    </FieldShell>
  );
}
