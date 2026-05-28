import { Map01, MessageChatCircle, SearchLg, Share07, UserCircle, Users01 } from '@untitledui/icons'
import { FeatureIconListSection } from '~/components/sections/FeatureIconListSection'

const featureIcons = [Map01, SearchLg, Users01, Share07, UserCircle, MessageChatCircle]

interface NetworkDetailSectionProps {
  title: string
  items: readonly { title: string; description: string }[]
}

export const NetworkDetailSection = (props: NetworkDetailSectionProps) => {
  return <FeatureIconListSection {...props} icons={featureIcons} />
}
