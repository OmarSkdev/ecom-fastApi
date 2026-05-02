from sqlmodel import Session, select, SQLModel
from app.database import engine
from app.models.location import Region, Comuna

CHILE_DATA = [
    {
        "id": 13, "name": "Metropolitana de Santiago",
        "comunas": [
            {"id": 13101, "name": "Santiago"},
            {"id": 13114, "name": "Las Condes"},
            {"id": 13115, "name": "Lo Barnechea"},
            {"id": 13123, "name": "Providencia"},
            {"id": 13132, "name": "Vitacura"},
            {"id": 13119, "name": "Maipú"},
            {"id": 13125, "name": "Quilicura"}
        ]
    },
    {
        "id": 5, "name": "Valparaíso",
        "comunas": [
            {"id": 5101, "name": "Valparaíso"},
            {"id": 5109, "name": "Viña del Mar"},
            {"id": 5103, "name": "Concón"}
        ]
    },
    {
        "id": 8, "name": "Biobío",
        "comunas": [
            {"id": 8101, "name": "Concepción"},
            {"id": 8107, "name": "Penco"},
            {"id": 8110, "name": "Talcahuano"}
        ]
    },
]

def seed_locations():
    
    print("Sincronizando tablas con la base de datos...")    
    SQLModel.metadata.create_all(engine)

    with Session(engine) as session:
        print("🌱 Iniciando el sembrado de ubicaciones...")

        for reg_data in CHILE_DATA:
            # Verificar si la región ya existe
            db_region = session.exec(select(Region).where(Region.id == reg_data["id"])).first()

            if not db_region:
                new_region = Region(id=reg_data["id"], name=reg_data["name"])
                session.add(new_region)
                session.commit()
                session.refresh(new_region)
                print(f"✅ Región creada: {new_region.name}")

                # Agregar sus comunas
                for com_data in reg_data["comunas"]:
                    new_comuna = Comuna(
                        id=com_data["id"],
                        name=com_data["name"],
                        region_id=new_region.id
                    )
                    session.add(new_comuna)

                session.commit()
                print(f" {len(reg_data['comunas'])} comuna agregadas.")
            else:
                print(f"⏩ Región {reg_data['name']} ya existe ")
        
        print(" ✨ Proceso de seed finalizado.")

if __name__ == "__main__":
    seed_locations()                