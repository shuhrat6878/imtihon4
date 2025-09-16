import { ISuccess } from "./suucess.interface";

export const successRes = (data: any, statusCode: number = 200): ISuccess => {
  return {
    statusCode,
    message: 'success',
    data,
  };
};