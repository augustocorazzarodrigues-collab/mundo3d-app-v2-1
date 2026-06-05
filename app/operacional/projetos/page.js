import PageHeader from '@/components/PageHeader';
import DataTable from '@/components/DataTable';
import { projetos } from '@/data/data';
export default function Page(){return <><PageHeader eyebrow="Módulo" title="Projetos" description="Acompanhamento de novos produtos, melhorias e desenvolvimento."/><DataTable columns={[{ key: 'codigo', label: 'Código' },{ key: 'projeto', label: 'Projeto' },{ key: 'categoria', label: 'Categoria' },{ key: 'responsavel', label: 'Responsável' },{ key: 'prazo', label: 'Prazo', type: 'date' },{ key: 'status', label: 'Status', type: 'badge' },{ key: 'prioridade', label: 'Prioridade', type: 'badge' },{ key: 'percentualConcluido', label: '% Concluído', type: 'percent' }]} rows={projetos}/></>;}
