export default function StudentInfo({...props}){
    return(
        <div>
            <h2>Họ tên : {props.name}</h2>
            <p>MSSV : {props.mssv}</p>
            <p>class : {props.class}</p>
        </div>
    )
}