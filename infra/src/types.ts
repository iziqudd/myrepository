export interface Credentials 
{
  login: string;
  password: string;
}

export type FieldName = "login" | "password";

export interface ValidationError 
{
  field: FieldName;
  message: string;
}