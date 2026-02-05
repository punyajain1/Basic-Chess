
export function Button({onClick , children}:{onClick : ()=> void  , children: React.ReactNode}){
    return<div>
        <button onClick={onClick} className="bg-green-500 px-8 py-4 text-2xl rounded hover:bg-green-700 text-white-220 font-bold p-4">{children}</button>

    </div>
}