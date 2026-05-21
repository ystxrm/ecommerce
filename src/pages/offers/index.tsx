import { useState } from 'react';
import { CountdownTimer } from '../../components/ui/countdownTimer';
import styles from './ofertasPage.css';


interface Produto {
  id: number;
  categoria: string;
  nome: string;
  avaliacao: number;
  avaliacoes: number;
  preco: number;
  precoOriginal: number;
  desconto: number;
  imagem: string;
}

const categorias = [
  { icon: '🏷️', label: 'Todas as ofertas' },
  { icon: '💻', label: 'Eletrônicos' },
  { icon: '📱', label: 'Celulares' },
  { icon: '🖥️', label: 'Informática' },
  { icon: '🏠', label: 'Casa e Decoração' },
  { icon: '🍳', label: 'Eletrodomésticos' },
  { icon: '👕', label: 'Moda' },
  { icon: '💄', label: 'Beleza e Perfumaria' },
  { icon: '⚽', label: 'Esportes e Lazer' },
];

const produtos: Produto[] = [
  { id: 1, categoria: 'Eletrônicos', nome: 'Fone de Ouvido Bluetooth', avaliacao: 4.5, avaliacoes: 128, preco: 199.90, precoOriginal: 299.90, desconto: 32, imagem: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80' },
  { id: 2, categoria: 'Celulares', nome: 'iPhone 13 128GB', avaliacao: 4.5, avaliacoes: 342, preco: 3299.00, precoOriginal: 4599.00, desconto: 28, imagem: 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=300&q=80' },
  { id: 3, categoria: 'Eletrodomésticos', nome: 'Air Fryer Philco 4,4L', avaliacao: 4.5, avaliacoes: 256, preco: 259.90, precoOriginal: 399.90, desconto: 35, imagem: 'https://images.unsplash.com/photo-1648067559788-d07475a23810?w=300&q=80' },
  { id: 4, categoria: 'Beleza e Perfumaria', nome: 'Perfume Importado Feminino 100ml', avaliacao: 4, avaliacoes: 98, preco: 149.90, precoOriginal: 299.90, desconto: 40, imagem: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=300&q=80' },
  { id: 5, categoria: 'Eletrônicos', nome: 'Smartwatch X Pro', avaliacao: 4.5, avaliacoes: 189, preco: 299.90, precoOriginal: 399.90, desconto: 35, imagem: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=300&q=80' },
];

function Estrelas({ valor }: { valor: number }) {
  return (
    <span className={styles.estrelas}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= Math.floor(valor) ? styles.estrelaCheia : i - 0.5 <= valor ? styles.estrelaMeia : styles.estrelaVazia}>★</span>
      ))}
    </span>
  );
}

function CardProduto({ produto }: { produto: Produto }) {
  return (
    <div className={styles.card}>
      <div className={styles.cardImgWrap}>
        <span className={styles.badge}>-{produto.desconto}%</span>
        <img src={produto.imagem} alt={produto.nome} className={styles.cardImg} />
      </div>
      <div className={styles.cardBody}>
        <span className={styles.cardCategoria}>{produto.categoria}</span>
        <p className={styles.cardNome}>{produto.nome}</p>
        <div className={styles.cardAval}>
          <Estrelas valor={produto.avaliacao} />
          <span className={styles.cardAvalNum}>({produto.avaliacoes})</span>
        </div>
        <div className={styles.cardPrecos}>
          <span className={styles.cardPreco}>R$ {produto.preco.toFixed(2).replace('.', ',')}</span>
          <div className={styles.cardPrecoOrigWrap}>
            <span className={styles.cardPrecoOrig}>R$ {produto.precoOriginal.toFixed(2).replace('.', ',')}</span>
            <button className={styles.btnCarrinho}>🛒</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function OfertasPage() {
  const [categoriaAtiva, setCategoriaAtiva] = useState('Todas as ofertas');

  const produtosFiltrados = categoriaAtiva === 'Todas as ofertas'
    ? produtos
    : produtos.filter(p => p.categoria === categoriaAtiva);

  return (
    <div className={styles.page}>

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.heroTag}>OFERTAS IMPERDÍVEIS</span>
          <h1 className={styles.heroTitle}>
            As melhores ofertas<br />
            <span className={styles.heroDestaque}>estão aqui!</span>
          </h1>
          <p className={styles.heroDesc}>
            Descontos incríveis em produtos selecionados especialmente para você.
          </p>
          <button className={styles.heroBtnPrimary}>
            Ver todas as ofertas →
          </button>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.heroIconWrap}>
            <span className={styles.heroIcon}>%</span>
          </div>
        </div>
      </section>

      <section className={styles.categoriasSection}>
        <div className={styles.categoriasScroll}>
          {categorias.map((cat) => (
            <button
              key={cat.label}
              className={`${styles.catBtn} ${categoriaAtiva === cat.label ? styles.catBtnAtivo : ''}`}
              onClick={() => setCategoriaAtiva(cat.label)}
            >
              <span className={styles.catIcon}>{cat.icon}</span>
              <span className={styles.catLabel}>{cat.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className={styles.destaque}>
        <div className={styles.destaqueHeader}>
          <h2 className={styles.sectionTitle}>Ofertas em destaque</h2>
          <button className={styles.linkVerTodas}>Ver todas as ofertas →</button>
        </div>
        <div className={styles.cardsGrid}>
          {produtosFiltrados.map((p) => (
            <CardProduto key={p.id} produto={p} />
          ))}
        </div>
      </section>

      <section className={styles.ofertaDia}>
        <div className={styles.ofertaDiaLeft}>
          <span className={styles.ofertaDiaTag}>OFERTA DO DIA</span>
          <h2 className={styles.ofertaDiaTitulo}>Oferta do dia</h2>
          <p className={styles.ofertaDiaDesc}>Aproveite! Essa oferta acaba em:</p>
          <CountdownTimer />
        </div>
        <div className={styles.ofertaDiaMeio}>
          <span className={styles.ofertaDiaBadge}>-45%</span>
          <img
            src="https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&q=80"
            alt="Caixa de Som JBL"
            className={styles.ofertaDiaImg}
          />
        </div>
        <div className={styles.ofertaDiaRight}>
          <span className={styles.ofertaDiaCat}>Áudio</span>
          <h3 className={styles.ofertaDiaNome}>Caixa de Som JBL Charge Essential 2</h3>
          <div className={styles.cardAval}>
            <Estrelas valor={5} />
            <span className={styles.cardAvalNum}>(512)</span>
          </div>
          <span className={styles.ofertaDiaPreco}>R$ 329,90</span>
          <span className={styles.ofertaDiaPrecoOrig}>R$ 599,90</span>
          <button className={styles.btnComprar}>🛒 Comprar agora</button>
        </div>
      </section>

      <section className={styles.garantias}>
        {[
          { icon: '🚚', titulo: 'Frete Grátis', desc: 'Em compras acima de R$199' },
          { icon: '🔒', titulo: 'Compra Segura', desc: 'Seus dados protegidos 100%' },
          { icon: '🔄', titulo: 'Troca Garantida', desc: 'Até 7 dias após o recebimento' },
          { icon: '🎧', titulo: 'Atendimento', desc: 'Suporte rápido e humanizado' },
        ].map((g) => (
          <div key={g.titulo} className={styles.garantiaItem}>
            <span className={styles.garantiaIcon}>{g.icon}</span>
            <div>
              <strong className={styles.garantiaTitulo}>{g.titulo}</strong>
              <p className={styles.garantiaDesc}>{g.desc}</p>
            </div>
          </div>
        ))}
      </section>

      <section className={styles.newsletter}>
        <div className={styles.newsletterLeft}>
          <h3 className={styles.newsletterTitulo}>Receba ofertas exclusivas</h3>
          <p className={styles.newsletterDesc}>Cadastre-se e receba as melhores promoções no seu e-mail.</p>
        </div>
        <div className={styles.newsletterForm}>
          <input type="email" placeholder="Seu melhor e-mail" className={styles.newsletterInput} />
          <button className={styles.newsletterBtn}>Cadastrar</button>
        </div>
      </section>

    </div>
  );
}