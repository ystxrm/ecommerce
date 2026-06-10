import React, { useState } from "react";
import "./supportFaq.css";

const faqs = [
  {
    question: "Como faço para acompanhar meu pedido?",
    answer: "Após a confirmação do pagamento, você receberá um e-mail com o código de rastreio. Você também pode acompanhar pelo campo \"Meus pedidos\" em sua conta.",
  },
  {
    question: "Quais são os prazos de entrega?",
    answer: "Os prazos variam de acordo com a sua localização e o método de envio escolhido. Em média, entregas para capitais levam de 2 a 5 dias úteis, e para o interior de 5 a 10 dias úteis.",
  },
  {
    question: "Como faço para solicitar uma troca ou devolução?",
    answer: "Você tem até 7 dias após o recebimento para solicitar troca ou devolução. Acesse \"Meus pedidos\", selecione o item e clique em \"Solicitar devolução\". Nossa equipe entrará em contato em até 24h.",
  },
  {
    question: "Quais formas de pagamento vocês aceitam?",
    answer: "Aceitamos cartões de crédito (Visa, Mastercard, Elo, Amex), boleto bancário, Pix e parcelamento em até 12x sem juros no cartão.",
  },
  {
    question: "Como funciona a garantia dos produtos?",
    answer: "Todos os produtos possuem garantia de fábrica de no mínimo 12 meses. Produtos com defeito de fabricação são trocados sem custo adicional para o cliente.",
  },
  {
    question: "Não recebi meu produto, o que fazer?",
    answer: "Se o prazo de entrega passou e você não recebeu o produto, entre em contato com nosso suporte via WhatsApp (11) 99999-9999 ou pelo e-mail atendimento@shopmais.com.br. Resolveremos em até 48h.",
  },
];

const contacts = [
  {
    icon: "💬",
    title: "WhatsApp",
    detail: "(11) 99999-9999",
    status: "Online agora",
    statusOk: true,
  },
  {
    icon: "✉️",
    title: "E-mail",
    detail: "atendimento@shopmais.com.br",
    status: "Resposta em até 24h",
    statusOk: false,
  },
  {
    icon: "🗨️",
    title: "Chat online",
    detail: "Fale com um atendente",
    status: "Online agora",
    statusOk: true,
  },
  {
    icon: "📞",
    title: "Telefone",
    detail: "(11) 3000-0000",
    status: "Seg a Sex das 8h às 18h",
    statusOk: false,
  },
];

const SupportFAQ: React.FC = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="support-faq-section">
      {/* FAQ */}
      <div className="support-faq">
        <div className="support-faq__header">
          <h2 className="support-faq__title">Perguntas frequentes</h2>
          <a href="#" className="support-faq__see-all">Ver todas as perguntas →</a>
        </div>
        <ul className="support-faq__list">
          {faqs.map((faq, i) => (
            <li
              key={i}
              className={`support-faq__item${open === i ? " support-faq__item--open" : ""}`}
            >
              <button
                className="support-faq__question"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span>{faq.question}</span>
                <svg
                  className="support-faq__chevron"
                  width="18" height="18"
                  viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="2.5"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              {open === i && (
                <div className="support-faq__answer">{faq.answer}</div>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Contact channels */}
      <div className="support-contact">
        <h2 className="support-contact__title">Fale com a gente</h2>
        <p className="support-contact__desc">
          Escolha o melhor canal para entrar<br />em contato com nosso time.
        </p>
        <ul className="support-contact__list">
          {contacts.map((c, i) => (
            <li className="support-contact__item" key={i}>
              <span className="support-contact__icon">{c.icon}</span>
              <div className="support-contact__info">
                <strong className="support-contact__name">{c.title}</strong>
                <span className="support-contact__detail">{c.detail}</span>
                <span className={`support-contact__status${c.statusOk ? " support-contact__status--online" : ""}`}>
                  {c.status}
                </span>
              </div>
              <svg className="support-contact__arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default SupportFAQ;