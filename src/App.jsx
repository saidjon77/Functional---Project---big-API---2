import { useState } from 'react'
import './App.css'

function App() {
  const [main, setMain] = useState("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJjH4eBQ-xq0XzzNRqY8iEheCjR3Mh6HREoA&s")
  const [img1, setImg1] = useState("https://thumbs.dreamstime.com/b/sea-water-ocean-wave-surfing-surface-colorful-vibrant-sunset-barrel-shape-124362369.jpg")
  const [img2, setImg2] = useState("https://t4.ftcdn.net/jpg/02/78/12/73/360_F_278127372_mWGRfu0XaAaJbrGCCo4b4WHLaXU4U3p7.jpg")
  const [img3, setImg3] = useState("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQURMuYLbw7THRCe1mQhASIauRuVo_0qBjZLA&s")
  const [img4, setImg4] = useState("https://media.istockphoto.com/id/1222233279/photo/wave-formation-of-the-adriatic-sea.jpg?s=612x612&w=0&k=20&c=k8tMZCIZE_vE9hRfW_aZDbILe6khgA1Q_UMq9j-gQ4I=")
  const [img5, setImg5] = useState("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTDZ4vKMuO2qKcn9xPfq25DEonRWcKiDt0cw&s")

  function img(id) {
    if (id == 1) {
      setMain(img1)
      setImg1(main)
    }
    if (id == 2) {
      setMain(img2)
      setImg2(main)
    }
    if (id == 3) {
      setMain(img3)
      setImg3(main)
    }
    if (id == 4) {
      setMain(img4)
      setImg4(main)
    }
    if (id == 5) {
      setMain(img5)
      setImg5(main)
    }
  }
  return (
    <div className="container">
      <div className="set-images">
        <img src={main} alt="" />
      </div>
      <div className="select-images">
        <img onClick={() => img(1)} src={img1} alt="" />
        <img onClick={() => img(2)} src={img2} alt="" />
        <img onClick={() => img(3)} src={img3} alt="" />
        <img onClick={() => img(4)} src={img4} alt="" />
        <img onClick={() => img(5)} src={img5} alt="" />
      </div>
    </div>
  )
}

export default App
