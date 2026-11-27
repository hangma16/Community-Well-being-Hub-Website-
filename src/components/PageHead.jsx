export default function PageHead({ title, lead }) {
  return (
    <header className="pagehead">
      <div className="wrap">
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
      </div>
    </header>
  );
}
