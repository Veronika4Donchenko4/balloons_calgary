import SetProductPage, { setMetadata } from '@/components/SetProductPage'

export const metadata = setMetadata('cat-set')

export default function Page() {
  return <SetProductPage id="cat-set" />
}
