// src/utils/exportPDF.js

import html2canvas from "html2canvas";
import jsPDF from "jspdf";

/*
=========================================
CONFIG
=========================================
*/

const PDF_CONFIG = {
  margin: 10,

  imageType: "PNG",

  imageQuality: 1,

  pdfFormat: "a4",

  pdfOrientation: "portrait",

  scale: 2,
};

/*
=========================================
GENERATE CANVAS
=========================================
*/

const generateCanvas =
  async (element) => {
    return await html2canvas(
      element,
      {
        scale:
          PDF_CONFIG.scale,

        useCORS: true,

        logging: false,

        backgroundColor:
          "#ffffff",

        allowTaint: true,

        scrollY:
          -window.scrollY,
      }
    );
  };

/*
=========================================
DOWNLOAD PDF
=========================================
*/

export const exportResumePDF =
  async ({
    element,
    fileName =
      "resume.pdf",
  }) => {
    try {
      if (!element) {
        throw new Error(
          "Resume element not found"
        );
      }

      const canvas =
        await generateCanvas(
          element
        );

      const imgData =
        canvas.toDataURL(
          "image/png",
          PDF_CONFIG.imageQuality
        );

      const pdf =
        new jsPDF({
          orientation:
            PDF_CONFIG.pdfOrientation,

          unit: "mm",

          format:
            PDF_CONFIG.pdfFormat,
        });

      const pdfWidth =
        pdf.internal.pageSize.getWidth();

      const pdfHeight =
        pdf.internal.pageSize.getHeight();

      const imgWidth =
        pdfWidth -
        PDF_CONFIG.margin *
          2;

      const imgHeight =
        (canvas.height *
          imgWidth) /
        canvas.width;

      let remainingHeight =
        imgHeight;

      let position =
        PDF_CONFIG.margin;

      /*
      =========================================
      FIRST PAGE
      =========================================
      */

      pdf.addImage(
        imgData,
        PDF_CONFIG.imageType,
        PDF_CONFIG.margin,
        position,
        imgWidth,
        imgHeight
      );

      remainingHeight -=
        pdfHeight;

      /*
      =========================================
      MULTI PAGE
      =========================================
      */

      while (
        remainingHeight > 0
      ) {
        position =
          remainingHeight -
          imgHeight +
          PDF_CONFIG.margin;

        pdf.addPage();

        pdf.addImage(
          imgData,
          PDF_CONFIG.imageType,
          PDF_CONFIG.margin,
          position,
          imgWidth,
          imgHeight
        );

        remainingHeight -=
          pdfHeight;
      }

      pdf.save(fileName);

      return {
        success: true,
        fileName,
      };
    } catch (error) {
      console.error(
        "PDF Export Error:",
        error
      );

      throw error;
    }
  };

/*
=========================================
EXPORT FROM REF
=========================================
*/

export const exportPDFByRef =
  async (
    ref,
    fileName
  ) => {
    if (
      !ref?.current
    ) {
      throw new Error(
        "Invalid resume reference"
      );
    }

    return exportResumePDF({
      element:
        ref.current,

      fileName,
    });
  };

/*
=========================================
GENERATE BLOB
=========================================
*/

export const generatePDFBlob =
  async (
    element
  ) => {
    if (!element) {
      throw new Error(
        "Element not found"
      );
    }

    const canvas =
      await generateCanvas(
        element
      );

    const imgData =
      canvas.toDataURL(
        "image/png"
      );

    const pdf =
      new jsPDF({
        orientation:
          PDF_CONFIG.pdfOrientation,

        unit: "mm",

        format:
          PDF_CONFIG.pdfFormat,
      });

    const pdfWidth =
      pdf.internal.pageSize.getWidth();

    const imgWidth =
      pdfWidth -
      PDF_CONFIG.margin *
        2;

    const imgHeight =
      (canvas.height *
        imgWidth) /
      canvas.width;

    pdf.addImage(
      imgData,
      PDF_CONFIG.imageType,
      PDF_CONFIG.margin,
      PDF_CONFIG.margin,
      imgWidth,
      imgHeight
    );

    return pdf.output(
      "blob"
    );
  };

/*
=========================================
OPEN PDF IN NEW TAB
=========================================
*/

export const openPDFPreview =
  async (
    element
  ) => {
    const blob =
      await generatePDFBlob(
        element
      );

    const url =
      URL.createObjectURL(
        blob
      );

    window.open(
      url,
      "_blank"
    );

    return url;
  };

/*
=========================================
DEFAULT EXPORT
=========================================
*/

const pdfExporter = {
  exportResumePDF,
  exportPDFByRef,
  generatePDFBlob,
  openPDFPreview,
};

export default pdfExporter;