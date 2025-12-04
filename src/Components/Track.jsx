import img1 from "../assets/imgg.jpg"; 
import img2 from "../assets/palpal.jpg";
import img3 from "../assets/sayaren.jpg";
import song1 from "../Components/Songs/sahiba.mp3";
import song2 from "../Components/Songs/song2.mp3";
import song3 from "../Components/Songs/saiyaara.mp3";


const tracks = [
  {
    title: "Sahiba (Official Music) : Aditya Rikhari, Ankita Chhetri",
    artist: "Aditya Rikhari",
    cover: img1,
    src: song1,
  },
  {
    title: "Pal Pal (Official Music)",
    artist: "Ali Soomro",
    cover: img2,
    src: song2,
  },
  {
    title: "Saiyaara Song (Official Music)",
    artist: "Faheen Abdullah",
    cover: img3,
    src: song3,
  },
];

export default tracks;