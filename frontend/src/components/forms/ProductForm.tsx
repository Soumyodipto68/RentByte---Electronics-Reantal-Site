import { ImagePlus, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Select,
  Textarea,
} from '#/components/ui'
import type { FormErrors } from '#/features/auth/validation'
import { validateProductForm } from '#/features/products/validation'
import { EQUIPMENT_CATEGORIES, PRODUCT_CONDITIONS } from '#/lib/constants'
import { isBackendConfigured } from '#/services/api-client'
import type {
  EquipmentCategory,
  Product,
  ProductCondition,
  ProductFormValues,
} from '#/types/product'
import { BackendNoticeBanner } from './BackendNoticeBanner'

export interface ProductFormProps {
  mode: 'create' | 'edit'
  initialProduct?: Product | null
  onCancel?: () => void
}

function buildInitialValues(product?: Product | null): ProductFormValues {
  if (!product) {
    return {
      title: '',
      category: '',
      brand: '',
      model: '',
      description: '',
      specifications: [{ key: '', value: '' }],
      includedAccessories: [],
      condition: '',
      dailyPrice: '',
      securityDeposit: '',
      location: '',
      images: [],
    }
  }

  return {
    title: product.title,
    category: product.category,
    brand: product.brand,
    model: product.model,
    description: product.description,
    specifications:
      product.specifications.length > 0
        ? product.specifications
        : [{ key: '', value: '' }],
    includedAccessories: product.includedAccessories,
    condition: product.condition,
    dailyPrice: String(product.dailyPrice),
    securityDeposit: String(product.securityDeposit),
    location: product.location,
    images: [],
  }
}

export function ProductForm({
  mode,
  initialProduct,
  onCancel,
}: ProductFormProps) {
  const [values, setValues] = useState<ProductFormValues>(() =>
    buildInitialValues(initialProduct),
  )
  const [errors, setErrors] = useState<FormErrors<ProductFormValues>>({})
  const [accessoryInput, setAccessoryInput] = useState('')
  const [imagePreviews, setImagePreviews] = useState<string[]>([])
  const [submittedNotice, setSubmittedNotice] = useState(false)
  const backendConnected = isBackendConfigured()

  const handleImagesChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? [])
    if (files.length === 0) return
    setValues((prev) => ({ ...prev, images: [...prev.images, ...files] }))
    setImagePreviews((prev) => [
      ...prev,
      ...files.map((file) => URL.createObjectURL(file)),
    ])
  }

  const removeImage = (index: number) => {
    setValues((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }))
    setImagePreviews((prev) => prev.filter((_, i) => i !== index))
  }

  const addSpecification = () => {
    setValues((prev) => ({
      ...prev,
      specifications: [...prev.specifications, { key: '', value: '' }],
    }))
  }

  const updateSpecification = (
    index: number,
    field: 'key' | 'value',
    val: string,
  ) => {
    setValues((prev) => ({
      ...prev,
      specifications: prev.specifications.map((spec, i) =>
        i === index ? { ...spec, [field]: val } : spec,
      ),
    }))
  }

  const removeSpecification = (index: number) => {
    setValues((prev) => ({
      ...prev,
      specifications: prev.specifications.filter((_, i) => i !== index),
    }))
  }

  const addAccessory = () => {
    const trimmed = accessoryInput.trim()
    if (!trimmed) return
    setValues((prev) => ({
      ...prev,
      includedAccessories: [...prev.includedAccessories, trimmed],
    }))
    setAccessoryInput('')
  }

  const removeAccessory = (index: number) => {
    setValues((prev) => ({
      ...prev,
      includedAccessories: prev.includedAccessories.filter(
        (_, i) => i !== index,
      ),
    }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmittedNotice(false)
    const validationErrors = validateProductForm(values)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    if (!backendConnected) {
      setSubmittedNotice(true)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {submittedNotice && (
        <BackendNoticeBanner
          message={
            mode === 'create'
              ? 'Listing form validated. Creating listings will be persisted once the Laravel backend API is connected.'
              : 'Listing changes validated. Updating listings will be persisted once the Laravel backend API is connected.'
          }
        />
      )}

      {/* Basic Details */}
      <Card>
        <CardHeader>
          <CardTitle>Equipment Details</CardTitle>
          <CardDescription>
            Provide clear, accurate hardware details for prospective renters.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            label="Product Name"
            required
            placeholder="e.g. Apple MacBook Pro 16-inch M3 Max"
            value={values.title}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, title: e.target.value }))
              if (errors.title)
                setErrors((prev) => ({ ...prev, title: undefined }))
            }}
            error={errors.title}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Select
              label="Category"
              required
              placeholder="Select category"
              value={values.category}
              onChange={(e) => {
                setValues((prev) => ({
                  ...prev,
                  category: e.target.value as EquipmentCategory,
                }))
                if (errors.category)
                  setErrors((prev) => ({ ...prev, category: undefined }))
              }}
              options={EQUIPMENT_CATEGORIES.map((c) => ({
                value: c.slug,
                label: c.label,
              }))}
              error={errors.category}
            />

            <Select
              label="Product Condition"
              required
              placeholder="Select condition"
              value={values.condition}
              onChange={(e) => {
                setValues((prev) => ({
                  ...prev,
                  condition: e.target.value as ProductCondition,
                }))
                if (errors.condition)
                  setErrors((prev) => ({ ...prev, condition: undefined }))
              }}
              options={PRODUCT_CONDITIONS.map((c) => ({
                value: c.value,
                label: c.label,
              }))}
              error={errors.condition}
            />

            <Input
              label="Brand"
              required
              placeholder="e.g. Apple, Sony, Dell"
              value={values.brand}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, brand: e.target.value }))
                if (errors.brand)
                  setErrors((prev) => ({ ...prev, brand: undefined }))
              }}
              error={errors.brand}
            />

            <Input
              label="Model"
              required
              placeholder="e.g. A2991, ILCE-7M4"
              value={values.model}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, model: e.target.value }))
                if (errors.model)
                  setErrors((prev) => ({ ...prev, model: undefined }))
              }}
              error={errors.model}
            />
          </div>

          <Textarea
            label="Description"
            required
            rows={4}
            placeholder="Describe condition, usage notes, and ideal use cases..."
            value={values.description}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, description: e.target.value }))
              if (errors.description)
                setErrors((prev) => ({ ...prev, description: undefined }))
            }}
            error={errors.description}
          />
        </CardContent>
      </Card>

      {/* Pricing & Location */}
      <Card>
        <CardHeader>
          <CardTitle>Pricing &amp; Location</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3">
          <Input
            label="Daily Rental Price"
            type="number"
            min={1}
            step="0.01"
            required
            placeholder="0.00"
            value={values.dailyPrice}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, dailyPrice: e.target.value }))
              if (errors.dailyPrice)
                setErrors((prev) => ({ ...prev, dailyPrice: undefined }))
            }}
            error={errors.dailyPrice}
          />

          <Input
            label="Security Deposit"
            type="number"
            min={0}
            step="0.01"
            required
            placeholder="0.00"
            value={values.securityDeposit}
            onChange={(e) => {
              setValues((prev) => ({
                ...prev,
                securityDeposit: e.target.value,
              }))
              if (errors.securityDeposit)
                setErrors((prev) => ({ ...prev, securityDeposit: undefined }))
            }}
            error={errors.securityDeposit}
          />

          <Input
            label="Location"
            required
            placeholder="City or neighborhood"
            value={values.location}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, location: e.target.value }))
              if (errors.location)
                setErrors((prev) => ({ ...prev, location: undefined }))
            }}
            error={errors.location}
          />
        </CardContent>
      </Card>

      {/* Specifications & Accessories */}
      <Card>
        <CardHeader>
          <CardTitle>Specifications &amp; Included Accessories</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-800">
                Technical Specifications
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addSpecification}
                leftIcon={<Plus className="h-3.5 w-3.5" />}
              >
                Add Spec
              </Button>
            </div>
            <div className="space-y-2.5">
              {values.specifications.map((spec, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <Input
                    aria-label="Specification name"
                    placeholder="e.g. RAM"
                    value={spec.key}
                    onChange={(e) =>
                      updateSpecification(idx, 'key', e.target.value)
                    }
                  />
                  <Input
                    aria-label="Specification value"
                    placeholder="e.g. 32GB Unified Memory"
                    value={spec.value}
                    onChange={(e) =>
                      updateSpecification(idx, 'value', e.target.value)
                    }
                  />
                  {values.specifications.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-label="Remove specification"
                      onClick={() => removeSpecification(idx)}
                    >
                      <Trash2 className="h-4 w-4 text-slate-400 hover:text-red-600" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3 border-t border-border-subtle pt-5">
            <span className="block text-sm font-medium text-slate-800">
              Included Accessories
            </span>
            <div className="flex gap-2.5">
              <Input
                aria-label="Add included accessory"
                placeholder="e.g. Original charger, protective case"
                value={accessoryInput}
                onChange={(e) => setAccessoryInput(e.target.value)}
              />
              <Button
                type="button"
                variant="outline"
                size="md"
                onClick={addAccessory}
              >
                Add
              </Button>
            </div>
            {values.includedAccessories.length > 0 && (
              <ul className="flex flex-wrap gap-2">
                {values.includedAccessories.map((item, idx) => (
                  <li
                    key={`${item}-${idx}`}
                    className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface-subtle px-3 py-1 text-xs font-medium text-slate-700"
                  >
                    <span>{item}</span>
                    <button
                      type="button"
                      onClick={() => removeAccessory(idx)}
                      aria-label={`Remove ${item}`}
                      className="text-slate-400 hover:text-red-600"
                    >
                      &times;
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Product Images Upload */}
      <Card>
        <CardHeader>
          <CardTitle>Product Images</CardTitle>
          <CardDescription>
            Select clear photos of your equipment. Local preview only until
            backend storage is connected.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border-strong bg-surface-subtle px-6 py-8 text-center transition-colors hover:border-accent-500 hover:bg-accent-50/30">
            <ImagePlus className="h-8 w-8 text-slate-400" aria-hidden="true" />
            <span className="mt-2 text-sm font-medium text-slate-700">
              Click to select equipment photos
            </span>
            <span className="mt-1 text-xs text-slate-500">
              PNG, JPG, or WebP
            </span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleImagesChange}
              className="sr-only"
            />
          </label>

          {imagePreviews.length > 0 && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {imagePreviews.map((url, idx) => (
                <div
                  key={url}
                  className="group relative aspect-square overflow-hidden rounded-xl border border-border-subtle bg-white"
                >
                  <img
                    src={url}
                    alt={`Selected upload ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    aria-label="Remove image"
                    className="absolute right-2 top-2 rounded-lg bg-slate-900/75 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex items-center justify-end gap-3">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" variant="primary" size="lg">
          {mode === 'create' ? 'Publish Listing' : 'Save Changes'}
        </Button>
      </div>
    </form>
  )
}
