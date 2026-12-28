export default function PageHeader({ tag, title, accent, lead }) {
  return (
    <>
      <div className="tag">{tag}</div>
      <h1 className="h1">{title} <i>{accent}</i></h1>
      <p className="lead">{lead}</p>
    </>
  );
}
