import { BaseBlock } from "./cms";
import { LexicalCaption } from "./cms";

export interface CMSImageSize {
  url: string;
  width: number;
  height: number;
  mimeType: string;
  filesize: number;
  filename: string;
}

interface CMSImageSizes {
  thumbnail?: CMSImageSize;
  square?: CMSImageSize;
  small?: CMSImageSize;
  medium?: CMSImageSize;
  large?: CMSImageSize;
  xlarge?: CMSImageSize;
  og?: CMSImageSize;
  [key: string]: CMSImageSize | undefined;
}

export interface ImageBlockInterface extends BaseBlock {
  blockType: 'imageBlock',
  fullBleed: boolean,
  caption: string,
  mobileImage: {
    id: string;
    url: string;
    alt?: string;
    filename?: string;
    mimeType?: string;
    filesize?: number;
    width?: number;
    height?: number;
    focalX?: number;
    focalY?: number;
    thumbnailURL?: string;
    createdAt?: string;
    updatedAt?: string;
    usage?: any[];
    caption?: LexicalCaption;
    sizes?: CMSImageSizes;
  }
}