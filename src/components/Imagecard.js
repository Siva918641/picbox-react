// importing images
import Imageone from "../assets/images/image_1.jpg"
import Imagetwo from "../assets/images/image_2.jpg"
import Imagethree from "../assets/images/image_3.jpg"
import Imagefour  from "../assets/images/image_4.jpg"
import Imagefive  from "../assets/images/image_5.jpg"
import Imagesix from "../assets/images/image_6.jpg"
import Imageseven from "../assets/images/image_7.jpg"
import Imageeight from "../assets/images/image_8.jpg"
import Imagenine from "../assets/images/image_9.jpg"


function Imagecard() {
  const allImages = [
    Imageone,
    Imagetwo,
    Imagethree,
    Imagefour,
    Imagefive,
    Imagesix,
    Imageseven,
    Imageeight,
    Imagenine
  ];

  const images = Array.from({ length: 25 }, (_, index) => ({
    id: index + 1,
    src: allImages[index % allImages.length]
  }));

  return (
    <div className="image-card">
      {images.map((img) => (
        <img
          key={img.id}
          src={img.src}
          alt=""
        />
      ))}
    </div>
  );
}

export default Imagecard;