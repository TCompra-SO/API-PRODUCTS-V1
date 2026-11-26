import axios from "axios";
import { Buffer } from "node:buffer";
import { PurchaseOrderI } from "../interfaces/purchaseOrder.interface";

const getPdfServiceUrl = (): string => {
  const baseUrl = process.env.API_PDF_SERVICE;
  if (!baseUrl) {
    throw new Error("Falta configurar API_PDF_SERVICE en el entorno");
  }
  return baseUrl.replace(/\/+$/, "");
};

export const requestPurchaseOrderPdf = async (
  orderData: PurchaseOrderI | Omit<PurchaseOrderI, "uid">,
): Promise<Buffer> => {
  const baseUrl = getPdfServiceUrl();

  const response = await axios.post(
    `${baseUrl}/v1/pdf/purchase-order`,
    orderData,
    {
      headers: {
        "x-internal-auth": process.env.INTERNAL_SECRET || "",
        "Content-Type": "application/json",
      },
      responseType: "arraybuffer",
      timeout: 45000,
    },
  );

  return Buffer.from(response.data);
};
