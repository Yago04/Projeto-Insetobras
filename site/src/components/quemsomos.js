import { useState } from "react";

import missaoImg from "../assets/image/fotoUsuario.png"; // substitua pelo seu caminho



export default function QuemSomosCarousel() {

const slides = [

{

image: missaoImg,

title: "QUEM SOMOS",

subtitle: "Nossa Missão",

description: `A Insetobras é uma empresa que se dedica à criação de insetos como tenebrios, grilos e baratas.
Iniciada em 14 de maio de 2021, começamos pequenos e fomos investindo em uma estrutura melhor ( o que ainda fazemos ).
A criação dos insetos é com base em farelo de trigo e verduras que nós plantamos (orgânicas)
Plantamos nossas verduras orgânicas e damos para os insetos, deste modo asseguramos que os insetos são animais bem nutridos e saudáveis.
Entregamos em todo o DF de maneira gratuita. Basta escolher seu pedido e combinar um lugar na sua cidade.
Estamos ampliando o atendimento para todo o Brasil.
Trabalhamos 100% com isso.
Estamos dedicados não apenas em criar insetos, mas proporcionar ao cliente uma experiência prazerosa de dar insetos para seus animais.
Dedicamos 10% do valor bruto da venda ao hospital da criança com câncer ABRACE
Situado no setor militar Urbano de Brasília.
Buscando sempre aperfeiçoamento no melhor atendimento, nós desenvolvemos boas embalagens para os insetos.
Eles vão em vasilhas com tampas furadas ( o cliente não precisa se preocupar com recipiente). Dentro do vasilhame vai a ração necessária para a alimentação dos insetos.
Observamos que no DF a entrega na cidade do cliente facilitou bastante, por isso deixamos na sua cidade. Se possível até na sua casa.
Quanto a outros Estados estamos atendendo por transportadora.`,

},

// Adicione mais slides se quiser

];



const [currentIndex, setCurrentIndex] = useState(0);



const goToPrev = () => {

setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

};



const goToNext = () => {

setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

};



return (

<section className="py-12 bg-white">

<div className="max-w-6xl mx-auto px-4">

<div className="flex flex-row items-center justify-between gap-10">

<div className="w-1/2">

<img

src={slides[currentIndex].image}

alt={slides[currentIndex].title}

className="w-full rounded-xl object-cover"

/>

</div>



<div className="w-1/2">

<h4 className="text-green-700 font-medium mb-2 border-b w-fit">

{slides[currentIndex].subtitle}

</h4>

<h2 className="text-3xl font-bold text-green-900 mb-4 leading-tight">

{slides[currentIndex].title}

</h2>

<p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">

{slides[currentIndex].description}

</p>

</div>

</div>

</div>

</section>

);

}