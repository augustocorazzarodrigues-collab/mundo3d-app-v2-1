import PageHeader from '@/components/PageHeader';
import DataTable from '@/components/DataTable';
import { financeiro } from '@/data/data';
export default function Page(){return <><PageHeader eyebrow="Módulo" title="Financeiro" description="Receitas e despesas do negócio para acompanhamento do saldo."/><DataTable columns={[{ key: 'data', label: 'Data', type: 'date' },{ key: 'tipo', label: 'Tipo', type: 'badge' },{ key: 'categoria', label: 'Categoria' },{ key: 'descricao', label: 'Descrição' },{ key: 'valor', label: 'Valor', type: 'currency' },{ key: 'centroCusto', label: 'Centro de Custo' },{ key: 'formaPgto', label: 'Forma Pgto' },{ key: 'status', label: 'Status', type: 'badge' }]} rows={financeiro}/></>;}
