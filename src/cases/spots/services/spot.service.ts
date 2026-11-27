import { api } from "@/lib/axios";

import type {
    SpotDTO,
    CreateSpotDTO,
    UpdateSpotDTO
} from "../dtos/spot.dto";

const ENDPOINT = '/spots';

export const SpotService = {

    async listAll(): Promise<SpotDTO[]> {

        const result = await api.get<SpotDTO[]>(ENDPOINT);

        return result.data;
    },

    async create(dto: CreateSpotDTO): Promise<SpotDTO> {

        const result = await api.post<SpotDTO>(ENDPOINT, dto);

        return result.data;
    },

    async update(
        id: string,
        dto: UpdateSpotDTO
    ): Promise<SpotDTO> {

        const result = await api.patch<SpotDTO>(
            `${ENDPOINT}/${id}`,
            dto
        );

        return result.data;
    },

    async remove(id: string): Promise<void> {

        await api.delete(`${ENDPOINT}/${id}`);
    }

}