export const datosIniciales = {
  estudiantes: [
    { 
      cedula: '0101010101', 
      nombre: 'Ana Pérez', 
      carrera: 'Sistemas', 
      email: 'ana@uleam.edu' 
    },
    { 
      cedula: '0202020202', 
      nombre: 'Luis Torres', 
      carrera: 'Contabilidad', 
      email: 'luis@uleam.edu' 
    },
    { 
      cedula: '1303030303', 
      nombre: 'María González', 
      carrera: 'Sistemas', 
      email: 'maria@uleam.edu' 
    }
  ],
  
  empresas: [
    { 
      ruc: "1790012345001", 
      nombre: "Textiles Andinos", 
      contacto: "María López", 
      telefono: "0987654321" 
    },
    { 
      ruc: "0998765432001", 
      nombre: "Comercial Import", 
      contacto: "Carlos Ruiz", 
      telefono: "0981122334" 
    }
  ],
  
  tutores: [
    { 
      cedula: '1312345678', 
      nombre: 'Ing. Ruiz', 
      especialidad: 'Redes', 
      email: 'ruiz@uleam.edu.ec', 
      telefono: '0991234567' 
    },
    { 
      cedula: '1323456789', 
      nombre: 'Ing. Morales', 
      especialidad: 'Software', 
      email: 'morales@uleam.edu.ec', 
      telefono: '0992345678' 
    },
    { 
      cedula: '1334567890', 
      nombre: 'Lic. Pérez', 
      especialidad: 'Administración', 
      email: 'perez@uleam.edu.ec', 
      telefono: '0993456789' 
    }
  ],
  
  asignaciones: [
    { 
      id: 1, 
      estudiante: 'Ana Pérez', 
      empresa: 'Textiles Andinos', 
      tutor: 'Ing. Ruiz', 
      inicio: '2025-05-01', 
      fin: '2025-07-30', 
      estado: 'En curso' 
    },
    { 
      id: 2, 
      estudiante: 'Luis Torres', 
      empresa: 'Comercial Import', 
      tutor: 'Ing. Morales', 
      inicio: '2025-04-15', 
      fin: '2025-07-15', 
      estado: 'En curso' 
    }
  ]
};