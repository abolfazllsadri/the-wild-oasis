import {
  HiTrash as DeleteIcon,
  HiSquare2Stack as DuplicateIcon,
  HiPencil as EditIcon,
} from 'react-icons/hi2';
import styled from 'styled-components';

import { CABIN_CARD } from '@/features/cabins/cabinCard';
import type { Cabin as CabinRecord } from '@/types';
import Can from '@/ui/access/Can';
import Menus from '@/ui/data/Menus';
import Table from '@/ui/data/Table';
import ConfirmDelete from '@/ui/feedback/ConfirmDelete';
import Modal from '@/ui/feedback/Modal';
import { formatCurrency } from '@/utils/helpers';
import CreateCabinForm from './CreateCabinForm';
import { useDeleteCabin } from './useDeleteCabin';
import { useSaveCabin } from './useSaveCabin';

const Img = styled.img`
  display: block;
  width: 6.4rem;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  object-position: center;
  border-radius: var(--border-radius-sm);
  background-color: var(--color-grey-100);
  box-shadow: inset 0 0 0 1px var(--color-grey-200);

  @container (max-width: ${CABIN_CARD.breakpoint}px) {
    width: 100%;
  }
`;

const Cabin = styled.div`
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-600);
  font-family: 'Sono', 'Consolas';
`;

const Price = styled.div`
  font-family: 'Sono', 'Consolas';
  font-weight: 600;
`;

const Discount = styled.div`
  font-family: 'Sono', 'Consolas';
  font-weight: 500;
  color: var(--color-green-700);
`;

/** Names a value on the phone card layout; the desktop table has headers. */
const MobileLabel = styled.span`
  display: none;
  color: var(--color-grey-500);
  font-weight: 400;

  @container (max-width: ${CABIN_CARD.breakpoint}px) {
    display: inline;
  }
`;

interface Props {
  cabin: CabinRecord;
}

export default function CabinRow({ cabin }: Props) {
  const { isDeleting, deleteCabin } = useDeleteCabin();
  const { isSaving: isCreating, saveCabin } = useSaveCabin();

  const {
    id: cabinId,
    name,
    maxCapacity,
    regularPrice,
    discount,
    image,
    description,
  } = cabin;

  function handleDuplicate() {
    saveCabin({
      cabin: {
        name: `Copy of ${name}`,
        maxCapacity,
        regularPrice,
        discount,
        image,
        description,
      },
    });
  }

  return (
    <Table.Row>
      <Img src={image ?? undefined} alt={`Cabin ${name} image`} />

      <Cabin>{name}</Cabin>

      <div>Fits up to {maxCapacity} guests</div>

      <Price>{formatCurrency(regularPrice)}</Price>
      {discount ? (
        <Discount>
          <MobileLabel>Discount </MobileLabel>
          {formatCurrency(discount)}
        </Discount>
      ) : (
        <strong>&mdash;</strong>
      )}

      <div>
        <Can permission="write">
          <Modal>
            <Menus.Menu>
              <Menus.Toggle id={cabinId} />

              <Menus.List id={cabinId}>
                <Menus.Button
                  icon={<DuplicateIcon />}
                  onClick={handleDuplicate}
                  disabled={isCreating}
                >
                  Duplicate
                </Menus.Button>

                <Modal.Open opens="edit">
                  <Menus.Button icon={<EditIcon />}>Edit</Menus.Button>
                </Modal.Open>

                <Modal.Open opens="delete">
                  <Menus.Button icon={<DeleteIcon />}>Delete</Menus.Button>
                </Modal.Open>
              </Menus.List>

              <Modal.Window name="edit">
                <CreateCabinForm cabinToEdit={cabin} />
              </Modal.Window>

              <Modal.Window name="delete">
                <ConfirmDelete
                  resourceName="cabin"
                  disabled={isDeleting}
                  onConfirm={() => deleteCabin(cabinId)}
                />
              </Modal.Window>
            </Menus.Menu>
          </Modal>
        </Can>
      </div>
    </Table.Row>
  );
}
