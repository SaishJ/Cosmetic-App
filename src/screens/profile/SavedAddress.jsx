import {View, Text, StyleSheet, ScrollView, FlatList} from 'react-native';
import React, {useState, useEffect} from 'react';
import {SIZES} from '../../theme/theme';
import AddressCard from '../../components/cards/AddressCard';
import ContainedButton from '../../components/buttons/ContainedButton';
import DeleteModal from '../../components/modals/DeleteModal';
import SCREENS from '../../navigator/screens';
import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query';
import apis from '../../axios/apis';
import Toast from 'react-native-toast-message';
import CustomLoader from '../../components/CustomLoader';
import NoDataAvl from '../../components/NoDataAvl';

const SavedAddress = ({navigation}) => {
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [addressToDelete, setAddressToDelete] = useState('');
  const queryClient = useQueryClient();

  const {data: savedAddress, isLoading: addressLoading} = useQuery({
    queryKey: ['savedAddress'],
    queryFn: () => apis.getSavedAddress(),
  });

  const {mutate: deleteMutate, isPending: deletePending} = useMutation({
    mutationKey: ['deleteAddress'],
    mutationFn: () => apis.deleteAddress(addressToDelete),
    onSuccess: ({data}) => {
      if (data[0]?.result == 1) {
        queryClient.invalidateQueries({queryKey: ['savedAddress']});
        Toast.show({type: 'success', text1: 'Address Deleted Successfully'});
      }
    },
  });

  const handleDelete = itemId => {
    setAddressToDelete(itemId);
    setDeleteOpen(true);
  };

  const handleEdit = _address => {
    navigation.navigate(SCREENS.editAddress, {
      oldAddress: _address,
    });
  };

  if (addressLoading) {
    return <CustomLoader />;
  }

  return (
    <View style={styles.parentContainer}>
      {!addressLoading && savedAddress?.data[0]?.result === 0 ? (
        <NoDataAvl label={'No Address Found'} />
      ) : (
        <View style={styles.addressContainer}>
          <FlatList
            data={savedAddress?.data?.reverse()}
            keyExtractor={item => item?.SER_NO}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: SIZES.paddingX,
              gap: 25,
              paddingVertical: SIZES.paddingY,
            }}
            renderItem={({item}) => (
              <AddressCard
                key={item.SER_NO}
                item={item}
                // isDeleteTable={true}
                isDeleteTable={savedAddress?.data?.length > 1}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            )}
          />
        </View>
      )}
      <ContainedButton
        title={'Add New Address'}
        onPress={() => navigation.navigate(SCREENS.addNewAddress)}
        additionalBtnStyles={{
          marginHorizontal: SIZES.paddingX,
          marginVertical: SIZES.paddingY,
        }}
      />
      <DeleteModal
        isOpen={deleteOpen}
        handleClose={() => setDeleteOpen(false)}
        content={`Are you sure you want to delete this address?`}
        handleDelete={() => {
          deleteMutate();
          setDeleteOpen(false);
        }}
      />
    </View>
  );
};

export default SavedAddress;

const styles = StyleSheet.create({
  parentContainer: {
    flexGrow: 1,
  },
  addressContainer: {
    flex: 1,
  },
});
