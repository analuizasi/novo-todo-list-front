import { Search } from 'lucide-react'
import { Input } from './Input'
import { Select } from './Select'
import styles from '../styles/components/TaskFilters.module.css'

function TaskFilters({ filtros, onChangeFiltros }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.buscaWrapper}>
        <Search className={styles.buscaIcon} size={18} />
        <Input
          placeholder="Buscar tarefas pelo título..."
          aria-label="Buscar tarefas"
          value={filtros.busca}
          onChange={(event) =>
            onChangeFiltros({ ...filtros, busca: event.target.value })
          }
          className={styles.busca}
        />
      </div>

      <div className={styles.selects}>
        <Select
          value={filtros.status}
          onChange={(event) =>
            onChangeFiltros({ ...filtros, status: event.target.value })
          }
          aria-label="Filtrar por status"
        >
          <option value="todas">Todas as tarefas</option>
          <option value="pendente">Pendentes</option>
          <option value="concluida">Concluídas</option>
        </Select>

        <Select
          value={filtros.prioridade}
          onChange={(event) =>
            onChangeFiltros({ ...filtros, prioridade: event.target.value })
          }
          aria-label="Filtrar por prioridade"
        >
          <option value="todas">Todas as prioridades</option>
          <option value="urgente">Urgente</option>
          <option value="alta">Alta</option>
          <option value="media">Média</option>
          <option value="baixa">Baixa</option>
        </Select>

        <Select
          value={filtros.ordenarPor}
          onChange={(event) =>
            onChangeFiltros({ ...filtros, ordenarPor: event.target.value })
          }
          aria-label="Ordenar por"
        >
          <option value="recente">Mais recentes</option>
          <option value="prazo">Prazo mais próximo</option>
          <option value="prioridade">Prioridade</option>
        </Select>
      </div>
    </div>
  )
}

export { TaskFilters }