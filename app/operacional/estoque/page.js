import PageHeader from '@/components/PageHeader';
import DataTable from '@/components/DataTable';
import { estoque } from '@/data/data';
export default function Page(){return <><PageHeader eyebrow="Módulo" title="Estoque" description="Controle de saldo, estoque mínimo e status dos materiais."/><DataTable columns={[{ key: 'codigo', label: 'Código' },{ key: 'item', label: 'Item / Material' },{ key: 'unidade', label: 'Unidade' },{ key: 'saldoAtual', label: 'Saldo Atual' },{ key: 'estoqueMinimo', label: 'Estoque Mínimo' },{ key: 'custoUnit', label: 'Custo Unit.', type: 'currency' },{ key: 'statusEstoque', label: 'Status', type: 'badge' }]} rows={estoque}/></>;}
