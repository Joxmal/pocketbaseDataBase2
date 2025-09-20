onRecordUpdateRequest((e) => {
    console.log("testing")

  // Verifica que el usuario esté autenticado
  if (!e.auth) {
    // Si no hay usuario autenticado, simplemente continúa
    return e.next();
  }

  // es super Usuario
  const isSuperuser = e.auth.isSuperuser()

  // Verifica si la colección tiene el campo 'created_by'
  const hasCreatedByField = e.collection.fields.some(field => field.name === "updated_by");

  // verifica que no sea un superUser
  if (hasCreatedByField && !isSuperuser) {
    e.record.set("updated_by", e.auth.id)
  }


  // Continúa con la creación del registro
  e.next();


});