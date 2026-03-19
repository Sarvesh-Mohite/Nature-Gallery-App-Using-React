// Write your code here.
import './index.css'

const ThumbnailItem = props => {
  const {imageDetails, setActiveImageId, isActive} = props
  const {thumbnailUrl, thumbnailAltText, id} = imageDetails

  const activeThumbnailClassName = isActive ? 'thumbnail active' : 'thumbnail'

  const onClickThumbnail = () => {
    setActiveImageId(id)
  }

  return (
    <li className="list-item">
      <button type="button" className="button" onClick={onClickThumbnail}>
        <img
          src={thumbnailUrl}
          alt={thumbnailAltText}
          className={activeThumbnailClassName}
        />
      </button>
    </li>
  )
}

export default ThumbnailItem
