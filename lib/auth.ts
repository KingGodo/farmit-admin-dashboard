export const HARDCODED_EMAIL = "kingtgodo@gmail.com";
export const HARDCODED_PASSWORD = "King@2001";

export const authenticate = (email: string, password: string) => {
  return email === HARDCODED_EMAIL && password === HARDCODED_PASSWORD;
};
