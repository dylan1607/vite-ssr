import {
  dispatchControlEvent,
  DocumentCustomEvent,
  ControlEventInstruction,
} from "@innovatrics/dot-document-auto-capture/events";
import { useState } from "react";
import {DocumentCamera, DocumentUi} from "./DocumentCamera";

function DocumentAutoCapture({ onPhotoTaken, onError, onBackClick }) {
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);

  const handlePhotoTaken = async (imageData, content) => {
    setIsButtonDisabled(false);
    onPhotoTaken(imageData, content);
  };

  const handleContinueDetection = () => {
    dispatchControlEvent(
      DocumentCustomEvent.CONTROL,
      ControlEventInstruction.CONTINUE_DETECTION,
    );

    setIsButtonDisabled(true);
  };

  return (
    <>
      <h2>Document auto capture</h2>
      {/* parent container must have position: relative */}
      <div className='relative'>
        <DocumentCamera
          cameraFacing="environment"
          onPhotoTaken={handlePhotoTaken}
          onError={onError}
        />
        <DocumentUi showCameraButtons />
      </div>
    </>
  );
}

export default DocumentAutoCapture;