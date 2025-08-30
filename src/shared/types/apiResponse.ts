export default interface IApiResponse {
  result?: unknown;
  statusCode?: number;
  isSuccess?: boolean;
  errorMessages?: Array<string>;
}

