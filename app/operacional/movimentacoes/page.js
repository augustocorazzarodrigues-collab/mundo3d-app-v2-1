import PageHeader from '@/components/PageHeader';
import DataTable from '@/components/DataTable';
import { movimentacoesEstoque } from '@/data/data';
export default function Page(){return <><PageHeader eyebrow="Módulo" title="Mov. Estoque" description="Histórico de entradas e saídas do estoque."/><DataTable columns={[{ key: 'data', label: 'Data', type: 'date' },{ key: 'tipo', label: 'Tipo', type: 'badge' },{ key: 'item', label: 'Item' },{ key: 'documento', label: 'Documento' },{ key: 'qtdKg', label: 'Qtd (Kg)' },{ key: 'valor', label: 'Valor', type: 'currency' }]} rows={movimentacoesEstoque}/></>;}
