import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
 
import { useAuth } from '../context/AuthContext'
import { Button } from './Button'
import { Card } from './Card'
import { Input } from './Input'
 
import styles from '../styles/components/LoginForm.module.css'
import { useState } from 'react'
 
const schema = z.object({
  email: z
    .string()
    .min(1, 'Informe seu e-mail.')
    .email('Informe um e-mail válido.'),
 
  senha: z
    .string()
    .min(1, 'Informe sua senha.'),
})
 
function LoginForm() {
  const { login } = useAuth()
  const navigate = useNavigate()
 
  const [erroCredenciais, setErroCredenciais] = useState(null)
 
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
  })
 
  async function aoSubmeter(data) {
    setErroCredenciais(null)
 
    const { error } = await login(data.email, data.senha)
 
    if (error) {
      setErroCredenciais('E-mail ou senha incorretos.')
      return
    }
 
    navigate('/dashboard')
  }
 
  return (
    <Card className={styles.card}>
      <h1 className={styles.titulo}>Entrar</h1>
 
      <form
        onSubmit={handleSubmit(aoSubmeter)}
        className={styles.formulario}
        noValidate
      >
        <Input
          label="E-mail"
          id="email"
          type="email"
          placeholder="voce@exemplo.com"
          {...register('email')}
          error={errors.email?.message}
        />
 
        <Input
          label="Senha"
          id="senha"
          type="password"
          placeholder="••••••••"
          {...register('senha')}
          error={errors.senha?.message}
        />
 
        {erroCredenciais && (
          <p role="alert" className={styles.erroGeral}>
            {erroCredenciais}
          </p>
        )}
 
        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Entrando...' : 'Entrar'}
        </Button>
      </form>
 
      <p className={styles.rodape}>
        Não tem conta? <Link to="/cadastro">Cadastre-se</Link>
      </p>
 
      <p className={styles.rodape}>
       <Link to="/recuperar-senha" className={styles.link}>
        Esqueci minha senha
       </Link>
      </p>
    </Card>
  )
}
 
export { LoginForm }
 
 