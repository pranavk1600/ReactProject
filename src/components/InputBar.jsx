function Input({ ref, placeholder}) {
  return (
    <>
      <input
        type="text"
        className="form-control"
        ref={ref}//ref change as per component ex name.eventt,manger
        placeholder={placeholder} // both are the dynamic 
      />
    </>
  );
}

export default Input;
