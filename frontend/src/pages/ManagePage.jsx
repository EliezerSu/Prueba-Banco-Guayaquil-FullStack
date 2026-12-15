import { Link, useParams } from "react-router";
import BatchManager from "../components/BatchManager.jsx";

export default function ManagePage() {
  const { productId } = useParams(); // el id que viene en la URL

  return (
    <main>
      <Link to="/products">← Volver a productos</Link>
      <BatchManager key={productId} productId={productId} />
    </main>
  );
}
