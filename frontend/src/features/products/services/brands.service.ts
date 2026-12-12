import { api } from '../../../conf/Api'
import type { BrandsResponse, ProductsResponse } from '../types'

export async function getBrands(page: number, limit: number): Promise<ProductsResponse> {
  const { data } = await api.get<BrandsResponse>('/brands', {
    params: { page, limit },
  })

  return data
}