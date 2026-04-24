import { BaseModel, column } from '@adonisjs/lucid/orm'

export default class Cliente extends BaseModel {
  @column({ isPrimary: true })
  declare codigo: number

  @column()
  declare nombre: string

  @column({ columnName: 'numeroTelefono' })
  declare numeroTelefono: string
}