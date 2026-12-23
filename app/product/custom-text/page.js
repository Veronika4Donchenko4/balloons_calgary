import SetProductPage, { setMetadata } from '@/components/SetProductPage'

export const metadata = setMetadata('custom-text')

export default function Page() {
  return <SetProductPage id="custom-text" />
}
