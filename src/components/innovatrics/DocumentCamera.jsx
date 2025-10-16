import React, { useEffect } from "react";
import { isBrowser } from "../../utils/browser";

/*
 * When component is initiliazed, sam.wasm file will be fetched from http://localhost:3000/sam.wasm.
 * That's why sam.wasm file need to be placed in root of public folder.
 */

function DocumentCamera(props) {
    // Load web components only on the client side
    if (isBrowser) import ("@innovatrics/dot-document-auto-capture");
    useEffect(() => {
        const documentAutoCaptureHTMLElement = document.getElementById(
        "x-dot-document-auto-capture",
    );

    if (documentAutoCaptureHTMLElement) {
      documentAutoCaptureHTMLElement.cameraOptions = props;
    }
  });
  // 1. Return empty custom web-component html TAG
  return <x-dot-document-auto-capture id="x-dot-document-auto-capture" />;
}

function DocumentUi(props) {
  if (isBrowser) import ("@innovatrics/dot-auto-capture-ui/document");
  useEffect(() => {
    const uiElement = document.getElementById(
      "x-dot-document-auto-capture-ui",
    );

    if (uiElement) {
      uiElement.props = props;
    }
  });

  return <x-dot-document-auto-capture-ui id="x-dot-document-auto-capture-ui" />;
}

export {DocumentCamera, DocumentUi};