import logo from './logo.svg'
import logo_dark from './logo_dark.svg'
import cross_icon from './cross_icon.svg'
import menu_icon from './menu_icon.svg'
import star_icon from './star_icon.svg'
import left_arrow from './left_arrow.svg'
import right_arrow from './right_arrow.svg'
import brand_img from './brand_img.png'
import apartament1 from './apartament1.jpg'
import apartament2 from './apartament2.jpg'
import apartament3 from './apartament3.jpg'
import apartment4 from './apartament4.jpg'
import apartment5 from './apartament5.jpg'
import apartament6 from './apartament6.jpg'
import testemunha1 from './testemunha1.png'
import testemunha2 from './testemunha2.png'
import testemunha4 from './testemunha4.jpg'
import testemunha3 from './testemunha3.png'

export const assets = {
    logo,
    logo_dark,
    cross_icon,
    menu_icon,
    star_icon,
    brand_img,
    apartament1,
    apartament2,
    apartament3,
    apartment4,
    apartment5,
    apartament6,
    left_arrow,
    right_arrow,
}

export const projectsData = [
    {
      title: "Residência Acácia",
      slug: "residencia-acacia",
      price: "12 500 000 MT",
      location: "Polana Cimento, Maputo",
      image: apartament1
    },
    {
      title: "Vila Índico",
      slug: "vila-indico",
      price: "18 000 000 MT",
      location: "Costa do Sol, Maputo",
      image: apartament2
    },
    {
      title: "Casa das Palmeiras",
      slug: "casa-das-palmeiras",
      price: "8 750 000 MT",
      location: "Matola Rio, Maputo",
      image: apartament3
    },
    {
      title: "Residência Baobá",
      slug: "residencia-baoba",
      price: "14 200 000 MT",
      location: "Sommerschield, Maputo",
      image: apartment4
    },
    {
      title: "Jardins da Matola",
      slug: "jardins-da-matola",
      price: "7 900 000 MT",
      location: "Matola A, Matola",
      image: apartment5
    },
    {
      title: "Vista da Baía",
      slug: "vista-da-baia",
      price: "10 500 000 MT",
      location: "Miramar, Maputo",
      image: apartament6
    },
    
  ];

  export const testimonialsData = [
    {
        name: "Ana Macuácua",
        title: "Gestora",
        image: testemunha1,
        alt: "Ana Macuácua",
        rating: 5,
        text: "Encontrámos uma casa perto da escola dos nossos filhos e conseguimos visitar o imóvel ao sábado."
    },
    {
        name: "Rui Nhantumbo",
        title: "Designer",
        image: testemunha2,
        alt: "Rui Nhantumbo",
        rating: 4,
        text: "Recebi as opções com os valores em meticais e foi fácil comparar as rendas na Matola."
    },
    {
        name: "Celina Mucavele",
        title: "Empresária",
        image: testemunha3,
        alt: "Celina Mucavele",
        rating: 5,
        text: "A equipa explicou os passos da venda e manteve-me informada depois de cada visita."
    },
    {
        name: "Paulo Langa",
        title: "Advogado",
        image: testemunha4,
        alt: "Paulo Langa",
        rating: 5,
        text: "Pude comparar bairros e escolher uma casa com um percurso mais curto até ao trabalho."
    }
];