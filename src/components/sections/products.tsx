import ProdutoCard from "@/components/sections/product-card"


export default function Products() {
    return (
        <div id='produtos'className="px-6 md:px-8 pt-16 pb-11.5 max-w-7xl mx-auto flex flex-col">
            <div className="flex flex-col justify-between">
                <h2 className="font-extrabold font-poppins text-sm pb-3">PRODUTOS OFERTADOS</h2>
                <h1 className="font-black font-nunito text-[40px]">Diversão e Aprendizado em um só lugar!</h1>
                <span className="border-b-2 pb-1 w-20 border-[#00033D]"></span>
            </div>
            <div className="flex">
                <p className="font-poppins font-normal text-base py-9">
                    Explore nossa seleção de jogos educativos e produtos exclusivos, desenvolvidos com muito carinho para trazer mais leveza e alegria ao dia a dia com o diabetes.
                </p>
            </div>
    <div className="py-12 px-4 w-full flex justify-center bg-gray-50">
      
      {/* Aqui é a mágica do Grid: 1 coluna no mobile, 2 colunas a partir do 'md' */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        <ProdutoCard 
        imageSrc="/gelinho-sandrinha-turma.jpg" 
        title="❄️ Gelinho da Sandrinha" 
        description="Uma solução prática e acessível para o manejo da hipoglicemia. Indicada para quem usa insulina, a Bala da Sandrinha é fácil de transportar e contém 17g de carboidrato, auxiliando na correção rápida e segura da hipoglicemia."
        />
        <ProdutoCard 
        imageSrc="/bala-sandrinha-fantoche.jpg" 
        title="🍬 Bala da Sandrinha" 
        description="Recurso desenvolvido para auxiliar no transporte seguro de medicamentos, especialmente a insulina, mantendo a temperatura adequada. Pode ser utilizado como compressa quente ou fria. Para transporte de medicamentos, deve ser mantido em congelador a -20°C por, no mínimo, 72 horas antes do uso."
        />
        <ProdutoCard 
        imageSrc="/livrinho-sandrinha-colorir.jpg" 
        title="📖 Livrinho da Sandrinha" 
        description="Um material educativo com ilustrações que ajudam crianças a compreenderem o diabetes tipo 1 de forma leve, lúdica e acessível. Estimula o aprendizado por meio da criatividade, tornando o cuidado mais natural desde a infância."
        />
        <ProdutoCard 
        imageSrc="/jogo-memoria-cartas-sandrinha.jpg" 
        title="🧠 Jogo da Memória da Sandrinha" 
        description="Um jogo educativo que estimula a memorização e o aprendizado por meio da associação de imagens e conceitos relacionados ao diabetes. Promove o entendimento de forma leve, divertida e interativa, fortalecendo o cuidado desde cedo."
        />
      </div>
    </div>
    </div>
    );
}
