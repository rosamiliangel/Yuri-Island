from PIL import Image
from rapidocr_onnxruntime import RapidOCR
import glob, os
ocr = RapidOCR()
for p in glob.glob('../attachments/*.png'):
    im = Image.open(p)
    print('\n', os.path.basename(p), im.size, im.mode)
    result, elapsed = ocr(p)
    if result:
        for item in result:
            print(item[1], 'box=', item[0])
