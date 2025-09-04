import { IPetRepository } from "../domain/repositories/IPetRepository.js";
import { Pet } from "../domain/entities/Pet.js";
import { CreatePetRequest } from "../../../types/pet.js";

export class CreatePetUseCase {
  private petRepository: IPetRepository;

  constructor(petRepository: IPetRepository) {
    this.petRepository = petRepository;
  }

  async execute(createPetBody: CreatePetRequest): Promise<Pet> {
    const pet = await this.petRepository.save(createPetBody);

    return pet;
  }
}
