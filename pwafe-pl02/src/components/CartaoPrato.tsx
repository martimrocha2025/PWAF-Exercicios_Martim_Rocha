import type { Prato } from '../types';
import Etiqueta from './Etiqueta';

type CartaoPratoProps = {
    prato: Prato;
};

export default function CartaoPrato({ prato }: CartaoPratoProps) {
    
    

    return (
<div>
    <h1>{prato.nome} - {prato.preco.toFixed(2)} €</h1>
<div className="flex gap-2 justify-center">
    {prato.alergenios.map((alergenio) =>(
        <Etiqueta key={alergenio} texto={alergenio} variante="Aviso"/>
        ))}

    {prato.vegetariano && (
        <Etiqueta texto="Vegetariano" variante="Normal"/>
    )}
</div>
</div>



    );
}