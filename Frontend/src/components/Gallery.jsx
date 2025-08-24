import React from 'react'

const Gallery = () => {
  const gallery = [
    "/gym/img1.webp",
    "/gym/img2.jpg",
    "/gym/img3.jpg",
    "/gym/img4.jpg", 
    "/gym/img5.jpg",
    "/gym/img6.jpg",
    "/gym/img7.jpg",
    "/gym/img8.jpg"
        ];
  return (
    <section className="gallery">
      <h1>BETTER BEATS BEST</h1>
      <div className="images">
        <div>
          {
            gallery.slice(0 , 3).map((element , index)=>(
              <img key={index} src={element} alt="gallery" />
            ))
          }
        </div>
        <div>
          {
            gallery.slice(3 , 6).map((element , index)=>(
              <img key={index} src={element} alt="gallery" />
            ))
          }
        </div>
        <div>
          {
            gallery.slice(6 , 8).map((element , index)=>(
              <img key={index} src={element} alt="gallery" />
            ))
          }
        </div>

      </div>
    </section>
  )
}

export default Gallery
