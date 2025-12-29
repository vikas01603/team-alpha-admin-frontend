import UploadArea from "../components/gallery/UploadArea";
import AlbumSelector from "../components/gallery/AlbumSelector";
import WatermarkToggle from "../components/gallery/WatermarkToggle";
import SelectionBox from "../components/gallery/SelectionBox";

function SmartGallery() {
  return (
    <div>
      <h1>Smart Gallery</h1>

      <div className="gallery-grid">
        <UploadArea />
        <AlbumSelector />
        <WatermarkToggle />
      </div>

      <div className="gallery-section">
        <SelectionBox />
      </div>
    </div>
  );
}

export default SmartGallery;
