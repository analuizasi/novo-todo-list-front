import { CheckCircle2, Search } from 'lucide-react'
import { EmptyState } from './EmptyState'
import { TaskCard } from './TaskCard'
import styles from '../styles/components/TaskList.module.css'

function TaskList({ tasks, temFiltroAtivo, onAlterada }) {
  if (tasks.length === 0) {
    if (temFiltroAtivo) {
      return (
        <EmptyState
          icon={Search}
          title="Nenhuma tarefa encontrada"
          description="Tente ajustar os filtros ou a busca para encontrar o que procura."
        />
      )
    }

    return (
      <EmptyState
        icon={CheckCircle2}
        title="Nenhuma tarefa ainda"
        description="Crie sua primeira tarefa usando o formulário acima."
      />
    )
  }

  return (
    <div className={styles.lista}>
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onAlterada={onAlterada} />
      ))}
    </div>
  )
}

export { TaskList }