import { BaseError } from './base-error';
import type { ErrorPayloadType } from '../types';

class UploadStalled extends BaseError {
  constructor(message = 'Connection stalled', payload: ErrorPayloadType = {}) {
    super(message, 'UPLOAD_STALLED', payload);
  }
}

export { UploadStalled };
