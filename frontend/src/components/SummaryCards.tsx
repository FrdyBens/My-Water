interface SummaryCardsProps {
  summary: Record<string, number>;
}

const SummaryCards = ({ summary }: SummaryCardsProps) => {
  const cards = [
    { label: 'Total billed', value: summary.total },
    { label: 'Paid', value: summary.paid },
    { label: 'Pending', value: summary.pending },
    { label: 'Overdue', value: summary.overdue }
  ];

  return (
    <div className="card-grid">
      {cards.map((card) => (
        <div className="card" key={card.label}>
          <h3>{card.label}</h3>
          <p>KES {card.value.toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
