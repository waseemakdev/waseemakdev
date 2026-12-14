import { xmlFeed } from '../server/xmlFeed'
import { youtubeChannelId } from '../src/description'

export default xmlFeed(
  `https://www.youtube.com/feeds/videos.xml?channel_id=${youtubeChannelId}`,
  /<feed[\s>]/i,
  'application/atom+xml',
)
