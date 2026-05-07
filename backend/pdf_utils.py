import fitz
import pytesseract

from PIL import Image


def extract_text_from_pdf(pdf_path):

    text = ""

    doc = fitz.open(pdf_path)

    for page in doc:

        page_text = page.get_text().strip()

        # DIGITAL PDF
        if page_text:
            text += page_text + "\n"

        # SCANNED PDF
        else:

            pix = page.get_pixmap()

            img = Image.frombytes(
                "RGB",
                [pix.width, pix.height],
                pix.samples,
            )

            ocr_text = pytesseract.image_to_string(img)

            text += ocr_text + "\n"

    doc.close()

    return text
