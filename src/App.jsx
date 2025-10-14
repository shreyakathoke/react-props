
import Footer from "./Footer";
import Nav from "./Nav"
import Sect2 from "./Sect2";
import Sect4 from "./Sect4";
import Section5 from "./Section5";


function App() {
  const MenuItems = [{
    logoimg:"Images/illustration/logo.png",
    home:"HOME",
    shop:"SHOP",
    Products:"PRODUCTS",
    Blogs:"BLOGS",
    Page:"PAGES",
    hamimg:"Images/illustration/hamimg.png",
    dogimg:"Images/illustration/dogimg.png",
    catimg:"Images/illustration/catimg.png"
  }];


  const Sec3Item=[
    {
    sect2img:"Images/illustration/imgpam.png",
    sect222:"Images/illustration/img-222.png",
  },
];

const Sec31Item=[
  {
    img222:"Images/illustration/cate1.jpg",
    textb2:"Bird"
  },

  {
    img222:"Images/illustration/cate2.jpg",
    textb2:"Cat"
  },

  {
    img222:"Images/illustration/cate3.jpg",
    textb2:"Dog"
  },

  {
    img222:"Images/illustration/cate4.jpg",
    textb2:"Fish"
  },

  {
    img222:"Images/illustration/cate5.jpg",
    textb2:"Hamster"
  },

  {
    img222:"Images/illustration/cate6.jpg",
    textb2:"Reptile"
  },
];

  const Sec4Item=[{

  }];

  const Sec5Items=[{
    sec5im:"Images/illustration/sec5img.jpg",
    sec5t:"Your Pet Will Love",
    sec5t2:"Safe, Fun, and Reliable Essentials",
    sec5t3:"Food bowls are containers for food and water for dogs and cats.They help ensure that pets always have a clean source of food…",
  }];


  

  const FooterItems=[{
    Foothd1:"Subscribe to our newsletter",
    Foothd12:" Register to receive newsletters to be updated about the latest activities of the store,.. ",
    Foothd2:"Information",
    Foothd21:" Contact our customer happiness team Monday-Friday 9am-5pm",
    Footn2:"8938098",
    Foothd22:"Follow Us:",
    payimg:"Images/illustration/payi.png",
    shophd:"Shop",
    Shdog:"Shop Dog",
    Shcat:"Shop Cat",
    Shbr:"Shop Brand",
    Ons:"On sale",
    AutD:"Auto-Delivery",
    Aussi:"Aussie Hazard Cover",


    Cushd:"Customer Service",
    TrO:"Track Order",
    Ret:"Returns",
    SHipIf:"Shipping Info",
    Rec:"Recalls & Advisories",
    PetSt:"Pet Store Locator",
    Hlp:"Help",
  }];

  return (
    <>
      <Nav menus={MenuItems}/>
      <Sect4 sec40={Sec4Item}/>
      <Sect2 sec30={Sec3Item} sec31={Sec31Item}/>
      <Section5 sec50={Sec5Items}/>
      <Footer foots={FooterItems}/>
    </>
  )
}

export default App
