export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  name: string;
  // Adicione outros campos que seu backend retorna (ex: username, role)
}

export interface RegisterRequest {
  name: string;     
  email: string;    
  password: string; 
}