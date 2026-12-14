import React, { useMemo } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { useToast } from '../../context/ToastContext';
import { Button, Card, PageHeader } from '../components/ui';
import { FileUploadField, SelectField, TagInputField, TextAreaField, TextField, ToggleField } from '../../components/form';
import {
  BADGE_OPTIONS, CATEGORY_OPTIONS, ProductFormValues, emptyProductForm, formToProduct, productToForm,
} from '../utils/productForm';
import { formatINR } from '../utils/format';

export const ProductFormPage: React.FC = () => {
  const { productId } = useParams();
  const { products } = useAdmin();
  const existing = productId ? products.find((p) => p.id === productId) : undefined;
  if (productId && !existing) return <Navigate to="/admin/products" replace />;
  return <ProductForm key={productId ?? 'new'} productId={productId} initial={existing ? productToForm(existing) : emptyProductForm} />;
};

const ProductForm: React.FC<{ productId?: string; initial: ProductFormValues }> = ({ productId, initial }) => {
  const navigate = useNavigate();
  const { addProduct, updateProduct } = useAdmin();
  const { showToast } = useToast();
  const isEdit = !!productId;

  const { control, handleSubmit, getValues, formState: { isSubmitting, isDirty } } = useForm<ProductFormValues>({
    defaultValues: initial,
    mode: 'onTouched',
  });

  const [image, name, price, originalPrice, category] = useWatch({
    control, name: ['image', 'name', 'price', 'originalPrice', 'category'],
  });
  const categoryLabel = useMemo(() => CATEGORY_OPTIONS.find((c) => c.value === category)?.label, [category]);

  const onSubmit = async (values: ProductFormValues) => {
    await new Promise((r) => setTimeout(r, 400)); // simulate API latency
    if (isEdit && productId) {
      const { id: _id, ...data } = formToProduct(values, productId);
      updateProduct(productId, data);
      showToast('Product updated', { description: values.name });
    } else {
      const { id: _id, ...data } = formToProduct(values, '');
      const created = addProduct(data);
      showToast('Product created', { description: created.name });
    }
    navigate('/admin/products');
  };

  return (
    <>
      <Link to="/admin/products" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#70452F] hover:text-[#C69A55] mb-3">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to products
      </Link>
      <PageHeader title={isEdit ? 'Edit Product' : 'Add Product'} subtitle="Fields marked * are required" />

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid lg:grid-cols-[1fr_340px] gap-6 items-start">
        <div className="space-y-6">
          <Card title="Basic Information">
            <div className="grid sm:grid-cols-2 gap-4">
              <TextField control={control} name="name" label="Product Name" required autoFocus minLength={3} maxLength={80} placeholder="Original Ooty Crispy Varkey" className="sm:col-span-2" />
              <TextField control={control} name="tamilName" label="Tamil Name" maxLength={80} placeholder="ஊட்டி பாரம்பரிய வர்க்கி" />
              <SelectField control={control} name="category" label="Category" required options={CATEGORY_OPTIONS} placeholder="Select category" />
              <TextField control={control} name="tagline" label="Tagline" required minLength={10} maxLength={120} className="sm:col-span-2" placeholder="Melts in your Nilgiri Chai…" />
              <TextAreaField control={control} name="description" label="Description" required minLength={30} maxLength={600} rows={5} className="sm:col-span-2" />
            </div>
          </Card>

          <Card title="Pricing & Inventory">
            <div className="grid sm:grid-cols-2 gap-4">
              <TextField control={control} name="price" label="Selling Price" type="number" required prefix="₹" min={1} max={100000} maxLength={6} placeholder="180" />
              <TextField control={control} name="originalPrice" label="Original Price (MRP)" type="number" prefix="₹" min={1} max={100000} maxLength={6}
                hint="Optional. Must be higher than the selling price."
                validate={(v) => Number(v) > Number(getValues('price') || 0) || 'MRP must be greater than the selling price'} />
              <TextField control={control} name="weight" label="Weight / Pack" required minLength={2} maxLength={30} placeholder="400g Box" />
              <TextField control={control} name="shelfLife" label="Shelf Life" required minLength={3} maxLength={60} placeholder="45 Days in airtight container" />
              <ToggleField control={control} name="inStock" label="In stock" description="Customers can order this item" />
              <ToggleField control={control} name="isCrispy" label="Crispy item" description="Shows the crispy tag" />
            </div>
          </Card>

          <Card title="Details">
            <div className="grid sm:grid-cols-2 gap-4">
              <TagInputField control={control} name="ingredients" label="Ingredients" required minTags={1} maxTags={15} className="sm:col-span-2" />
              <TextField control={control} name="bakingStyle" label="Baking Style" required minLength={3} maxLength={60} placeholder="Baked in Nilgiri Firewood Oven" className="sm:col-span-2" />
              <SelectField control={control} name="badge" label="Badge" options={BADGE_OPTIONS} placeholder="No badge" />
              <div className="grid grid-cols-2 gap-4">
                <TextField control={control} name="rating" label="Rating" type="number" required allowDecimal min={1} max={5} maxLength={4} suffix="/ 5" />
                <TextField control={control} name="reviewsCount" label="Reviews" type="number" allowZero min={0} max={100000} maxLength={6} />
              </div>
              <FileUploadField control={control} name="image" label="Product Image" required className="sm:col-span-2" />
            </div>
          </Card>
        </div>

        <div className="space-y-6 lg:sticky lg:top-6">
          <Card title="Live Preview">
            <div className="rounded-xl overflow-hidden border border-[#A87952]/20 bg-white">
              <div className="aspect-[4/3] bg-[#F7EBD7] flex items-center justify-center text-[#A87952] text-xs">
                {image ? <img src={image} alt="" className="w-full h-full object-cover" onError={(e) => (e.currentTarget.style.display = 'none')} /> : 'Image preview'}
              </div>
              <div className="p-3.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#C69A55]">{categoryLabel ?? 'Category'}</p>
                <p className="font-serif font-bold mt-0.5 line-clamp-2">{name || 'Product name'}</p>
                <p className="mt-1 font-black">
                  {price ? formatINR(Number(price)) : '₹0'}
                  {originalPrice && <span className="ml-2 text-xs font-medium line-through text-[#A87952]">{formatINR(Number(originalPrice))}</span>}
                </p>
              </div>
            </div>
          </Card>
          <div className="flex gap-2">
            <Button type="submit" disabled={isSubmitting || (isEdit && !isDirty)} className="flex-1">
              <Save className="w-4 h-4" /> {isSubmitting ? 'Saving…' : isEdit ? 'Save Changes' : 'Create Product'}
            </Button>
            <Button type="button" variant="ghost" onClick={() => navigate('/admin/products')}>Cancel</Button>
          </div>
        </div>
      </form>
    </>
  );
};
