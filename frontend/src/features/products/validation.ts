import type { FormErrors } from '#/features/auth/validation'
import type { ProductFormValues } from '#/types/product'

export function validateProductForm(
  values: ProductFormValues,
): FormErrors<ProductFormValues> {
  const errors: FormErrors<ProductFormValues> = {}

  if (!values.title.trim()) {
    errors.title = 'Product name is required.'
  } else if (values.title.trim().length < 3) {
    errors.title = 'Product name must be at least 3 characters.'
  }

  if (!values.category) {
    errors.category = 'Please select a category.'
  }

  if (!values.brand.trim()) {
    errors.brand = 'Brand is required.'
  }

  if (!values.model.trim()) {
    errors.model = 'Model is required.'
  }

  if (!values.description.trim()) {
    errors.description = 'Description is required.'
  } else if (values.description.trim().length < 20) {
    errors.description = 'Description must be at least 20 characters.'
  }

  if (!values.condition) {
    errors.condition = 'Please select the product condition.'
  }

  const dailyPrice = Number(values.dailyPrice)
  if (
    !values.dailyPrice.trim() ||
    Number.isNaN(dailyPrice) ||
    dailyPrice <= 0
  ) {
    errors.dailyPrice = 'Enter a valid daily rental price greater than 0.'
  }

  const securityDeposit = Number(values.securityDeposit)
  if (
    !values.securityDeposit.trim() ||
    Number.isNaN(securityDeposit) ||
    securityDeposit < 0
  ) {
    errors.securityDeposit = 'Enter a valid security deposit (0 or more).'
  }

  if (!values.location.trim()) {
    errors.location = 'Pickup location is required.'
  }

  return errors
}
