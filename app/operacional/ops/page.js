import PageHeader from '@/components/PageHeader';
import DataTable from '@/components/DataTable';
import { ordensProducao } from '@/data/data';
export default function Page(){return <><PageHeader eyebrow="Módulo" title="Ordens Produção" description="Controle da fila produtiva por cliente, produto e prazo."/><DataTable columns={[{ key: 'numero', label: 'Nº OP' },{ key: 'dataAbertura', label: 'Data Abertura', type: 'date' },{ key: 'cliente', label: 'Cliente' },{ key: 'produto', label: 'Produto' },{ key: 'qtd', label: 'Qtd' },{ key: 'tempoPrev', label: 'Tempo Prev. (h)' },{ key: 'materialPrev', label: 'Material Prev. (g)' },{ key: 'prazo', label: 'Prazo', type: 'date' },{ key: 'status', label: 'Status', type: 'badge' }]} rows={ordensProducao}/></>;}
