import { xmlFeed } from '../server/xmlFeed.js'
import { youtubeChannelId } from '../src/description.js'

export default xmlFeed(
  `https://www.youtube.com/feeds/videos.xml?channel_id=${youtubeChannelId}`,
  /<feed[\s>]/i,
  'application/atom+xml',
)
