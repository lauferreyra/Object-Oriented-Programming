export class UserProfile {
  private username!: string;
  private email!: string;
  private password!: string;

  constructor(username: string, email: string, password: string) {
    this.setUsername(username);
    this.setEmail(email);
    this.setPassword(password);
  }

  setUsername(username: string): void {
    if (username.trim().length === 0) {
      throw new Error('El nombre de usuario no puede estar vacío');
    }
    this.username = username;
  }

  getUsername(): string {
    return this.username;
  }

  setEmail(email: string): void {
    if (!email.includes('@')) {
      throw new Error('Email inválido');
    }
    this.email = email;
  }

  getEmail(): string {
    return this.email;
  }


  setPassword(password: string): void {
    if (password.length < 8) {
      throw new Error('La contraseña debe tener al menos 8 caracteres');
    }
    this.password = password;
  }

  displayProfile(): void {
    console.log(`Username: ${this.username}`);
    console.log(`Email: ${this.email}`);
  }
}
