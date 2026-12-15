import { Component } from "react";
import { logError } from "../utils/logger.js";

export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    logError("Error en la interfaz", error);
  }

  render() {
    if (this.state.hasError) {
      return <p role="alert">Algo salió mal. Recarga la página.</p>;
    }
    return this.props.children;
  }
}
